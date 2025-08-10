function employees(name, email, age, grade) {
  this.name = name;
  this.email = email;
  this.age = age;
  this.grade = grade;
}

var empDetails = [
  new employees("Areesha", "areeshakomal45@gmail.com", 9, 2),
  new employees("Maham", "maha@gmail.com", 11, 4),
  new employees("Iqra", "iqra@gmail.com", 22, 11),
  new employees("Rida", "rida@gmail.com", 12, 6),
  new employees("Sajjad", "sajjad@gmail.com", 10, 5),
  new employees("Fiza", "fiza@gmail.com", 11, 5),
  new employees("Sawera", "sawera@gmail.com", 15, 7),
  new employees("Jannat", "jannat@gmail.com", 14, 6),
  new employees("Afzal", "afzal@gmail.com", 17, 7),
  new employees("Tehmeena", "tehmeena@gmail.com", 10, 4),
  new employees("Sonia", "sonia@gmail.com", 16, 9),
  new employees("Nida", "nida@gmail.com", 12, 5),
  new employees("Jhangheer", "jhangheer@gmail.com", 9, 2),
  new employees("Mahi", "mahi@gmail.com", 11, 4),
  new employees("Aniya", "aniya@gmail.com", 22, 11),
  new employees("Asif", "asif@gmail.com", 12, 6),
  new employees("Aina", "aina@gmail.com", 10, 5),
  new employees("Samar", "samar@gmail.com", 11, 5),
  new employees("Amal", "amal@gmail.com", 15, 7),
  new employees("Ayisha", "ayish@gmail.com", 14, 6),
  new employees("Ahmed", "ahmed@gmail.com", 13, 7),
  new employees("Fatima", "fatima@gmail.com", 16, 10),
  new employees("Bilal", "bilal@gmail.com", 11, 5),
  new employees("Zainab", "zainab@gmail.com", 17, 9),
  new employees("Hassan", "hassan@gmail.com", 14, 7),
  new employees("Sara", "sara@gmail.com", 10, 4),
  new employees("Tariq", "tariq@gmail.com", 12, 6),
  new employees("Kiran", "kiran@gmail.com", 15, 8),
  new employees("Noman", "noman@gmail.com", 13, 7),
  new employees("Shazia", "shazia@gmail.com", 11, 5),
  new employees("Ahmed", "ahmed@gmail.com", 13, 7),
  new employees("Fatima", "fatima@gmail.com", 16, 10),
  new employees("Bilal", "bilal@gmail.com", 11, 5),
  new employees("Zainab", "zainab@gmail.com", 17, 9),
  new employees("Hassan", "hassan@gmail.com", 14, 7),
  new employees("Sara", "sara@gmail.com", 10, 4),
  new employees("Tariq", "tariq@gmail.com", 12, 6),
  new employees("Kiran", "kiran@gmail.com", 15, 8),
  new employees("Noman", "noman@gmail.com", 13, 7),
  new employees("Shazia", "shazia@gmail.com", 11, 5),
  new employees("Ahmed", "ahmed@gmail.com", 13, 7),

];

console.log("empDetails:");
empDetails.forEach(function (employees, index) {
  console.log(`${index + 1}. Name: ${employe.name}, Age: ${employe.age}, Grade: ${employe.grade}, Email: ${student.email}`);
});