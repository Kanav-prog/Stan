export const money = (n) =>
  n
    ? '$' +
      (n / 100).toLocaleString('en-US', {
        minimumFractionDigits: n % 100 ? 2 : 0,
        maximumFractionDigits: 2,
      })
    : 'Free'
