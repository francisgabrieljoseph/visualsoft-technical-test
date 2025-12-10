(function () {
  class CountdownTimer {
    constructor(element, endDate) {
      this.element = element;
      this.endDate = new Date(endDate).getTime();
      this.daysEl = element.querySelector('[data-days]');
      this.hoursEl = element.querySelector('[data-hours]');
      this.minutesEl = element.querySelector('[data-minutes]');
      this.secondsEl = element.querySelector('[data-seconds]');

      if (isNaN(this.endDate)) {
        console.error('Invalid end date format. Please use YYYY-MM-DDTHH:MM:SS');
        return;
      }

      this.update();
      this.interval = setInterval(() => this.update(), 1000);
    }

    update() {
      const now = new Date().getTime();
      const distance = this.endDate - now;

      if (distance < 0) {
        clearInterval(this.interval);
        this.updateDisplay(0, 0, 0, 0);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      this.updateDisplay(days, hours, minutes, seconds);
    }

    updateDisplay(days, hours, minutes, seconds) {
      if (this.daysEl) this.daysEl.textContent = this.formatTime(days);
      if (this.hoursEl) this.hoursEl.textContent = this.formatTime(hours);
      if (this.minutesEl) this.minutesEl.textContent = this.formatTime(minutes);
      if (this.secondsEl) this.secondsEl.textContent = this.formatTime(seconds);
    }

    formatTime(time) {
      return time < 10 ? `0${time}` : time;
    }
  }

  const initCountdowns = () => {
    document.querySelectorAll('[data-section-type="sales-banner"]').forEach((bannerElement) => {
      const countdownElement = bannerElement.querySelector('[data-countdown]');

      if (!countdownElement || countdownElement.dataset.countdownInitialized === 'true') {
        return;
      }

      const endDate = bannerElement.getAttribute('data-end-date');

      if (endDate) {
        countdownElement.dataset.countdownInitialized = 'true';
        new CountdownTimer(countdownElement, endDate);
      }
    });
  };

  document.addEventListener('DOMContentLoaded', initCountdowns);
  document.addEventListener('shopify:section:load', initCountdowns);
})();
