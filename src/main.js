import './style.css'
import {
  episode1,
  episode2,
  episode3,
  episode4,
  episode5,
  episode6,
  episode7,
  episode8,
  episode9,
  episode10,
  episode11,
} from './js/app.js'

const episodes = [
  episode1,
  episode2,
  episode3,
  episode4,
  episode5,
  episode6,
  episode7,
  episode8,
  episode9,
  episode10,
  episode11,
];

const buttons = Array.from(document.querySelectorAll("aside button"));

buttons.forEach((button, index) => {
  button.addEventListener("click", episodes[index]);
});