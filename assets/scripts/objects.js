const movieList = document.getElementById('movie-list');

// movieList.style.backgroundColor = 'red';
// movieList.style['backgroundColor'] = 'red';
movieList.style['background-color'] = 'red';
movieList.style.display = 'block';

const chosenLevel = 'chosenLevelByUser';

const person = {
  name: 'luffy',
  age: 30,
  [chosenLevel]: 'easy',
  hobbies: ['sport', 'cooking'],
  greet: function () {
    alert('Hi there!');
  },
  2.3: 'Hello',
};

person.isAdmin = true;
console.log(person);

// person.greet();
// delete person.age;
// person.age = undefined;

// const person2 = {
//   name: 'max',
//   age: 20,
//   hobbies: ['coding'],
//   greet: () => alert('hi'),
//   showHobbies: () => console.log(this.hobbies),
// };

// person2.greet();
// person2.showHobbies();

// const person3 = {
//   'first name': 'Sanji',
//   age: 30,
//   hobbies: ['Cooking'],
//   greet: () => alert('hi'),
//   showHobbies: () => console.log(this.hobbies),
//   2.3: 'Hello',
// };
// console.log(person3['first name']);
// console.log(person3[2.3]);
