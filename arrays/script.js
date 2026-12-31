let arr = ["khairi", 13, true];

let messages = [
  "Hey, how's it going?",
  "I'm great, thank you! How about you?",
  "All good. Been working on my portfolio lately.",
];

let newMessage = "Same here!";
messages.push(newMessage);
console.log(messages);

messages.pop(newMessage);
console.log(messages);

messages.splice(newMessage);
console.log(messages);
