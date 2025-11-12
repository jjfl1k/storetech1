
  // querySelector — выбирает первый элемент, подходящий под селектор
const header = document.querySelector('header')

// querySelectorAll — выбирает все элементы, подходящие под селектор
const cards = document.querySelectorAll('.card')

// Пример — добавить эффект при наведении:
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.05)'
  })
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)'
  })
})
