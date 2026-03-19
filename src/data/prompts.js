const prompts = [
  // Brawl Stars (1-10)
  {id:1,cat:"Video Games & Fun",sub:"Brawl Stars",text:"Which Brawler is the best for Gem Grab and why?"},
  {id:2,cat:"Video Games & Fun",sub:"Brawl Stars",text:"Imagine you found a Legendary Starr Drop; what is inside?"},
  {id:3,cat:"Video Games & Fun",sub:"Brawl Stars",text:"Describe your favorite skin in the game."},
  {id:4,cat:"Video Games & Fun",sub:"Brawl Stars",text:"How do you and your friends work together to win a match?"},
  {id:5,cat:"Video Games & Fun",sub:"Brawl Stars",text:"If you could design a new map, what obstacles would it have?"},
  {id:6,cat:"Video Games & Fun",sub:"Brawl Stars",text:"Why is El Primo's super move so helpful?"},
  {id:7,cat:"Video Games & Fun",sub:"Brawl Stars",text:"What is the hardest part about playing Showdown?"},
  {id:8,cat:"Video Games & Fun",sub:"Brawl Stars",text:"Explain how to use a gadget at the perfect time."},
  {id:9,cat:"Video Games & Fun",sub:"Brawl Stars",text:"If you were a Brawler, what would your \"voice line\" be?"},
  {id:10,cat:"Video Games & Fun",sub:"Brawl Stars",text:"Write about a time you made an epic comeback in a match."},
  // General Gaming (11-22)
  {id:11,cat:"Video Games & Fun",sub:"General Gaming",text:"What is the best video game ever made?"},
  {id:12,cat:"Video Games & Fun",sub:"General Gaming",text:"If you could live inside any game for one day, which one?"},
  {id:13,cat:"Video Games & Fun",sub:"General Gaming",text:"Describe a boss fight that was really hard to win."},
  {id:14,cat:"Video Games & Fun",sub:"General Gaming",text:"What makes a game \"bad\" or boring to play?"},
  {id:15,cat:"Video Games & Fun",sub:"General Gaming",text:"Is it better playing games alone or with friends?"},
  {id:16,cat:"Video Games & Fun",sub:"General Gaming",text:"Design a new power-up that makes your character fly."},
  {id:17,cat:"Video Games & Fun",sub:"General Gaming",text:"What is your favorite way to play: console, phone, or PC?"},
  {id:18,cat:"Video Games & Fun",sub:"General Gaming",text:"Describe the coolest graphics you have ever seen."},
  {id:19,cat:"Video Games & Fun",sub:"General Gaming",text:"If you invented a game, what would the main character look like?"},
  {id:20,cat:"Video Games & Fun",sub:"General Gaming",text:"Why is it fun to play games with your friends online?"},
  {id:21,cat:"Video Games & Fun",sub:"General Gaming",text:"What is the best part about Super Mario?"},
  {id:22,cat:"Video Games & Fun",sub:"General Gaming",text:"What is the best superpower for a character to have?"},
  // Arcades & Amusement Parks (23-34)
  {id:23,cat:"Video Games & Fun",sub:"Arcades",text:"Which game is the best for winning the most tickets?"},
  {id:24,cat:"Video Games & Fun",sub:"Arcades",text:"Describe the sound of a busy arcade on a Saturday."},
  {id:25,cat:"Video Games & Fun",sub:"Arcades",text:"What is the coolest prize you ever got from a prize shop?"},
  {id:26,cat:"Video Games & Fun",sub:"Arcades",text:"How do you feel when you finally get the high score?"},
  {id:27,cat:"Video Games & Fun",sub:"Arcades",text:"Describe the claw machine—is it easy or hard?"},
  {id:28,cat:"Video Games & Fun",sub:"Amusement Parks",text:"What does it feel like when a roller coaster drops?"},
  {id:29,cat:"Video Games & Fun",sub:"Amusement Parks",text:"Describe the smell of the park food."},
  {id:30,cat:"Video Games & Fun",sub:"Amusement Parks",text:"Which ride is way too scary for you?"},
  {id:31,cat:"Video Games & Fun",sub:"Amusement Parks",text:"Which ride is way too scary for your Dad?"},
  {id:32,cat:"Video Games & Fun",sub:"Amusement Parks",text:"Which ride is way too scary for your Mom?"},
  {id:33,cat:"Video Games & Fun",sub:"Amusement Parks",text:"If you could build a theme park, what is the name?"},
  {id:34,cat:"Video Games & Fun",sub:"Amusement Parks",text:"Why is waiting in line the worst part of the day?"},
  // Food (35-44)
  {id:35,cat:"Food & Movies",sub:"Delicious Treats",text:"Why are waffles better than pancakes (or the other way around)?"},
  {id:36,cat:"Food & Movies",sub:"Delicious Treats",text:"Describe the perfect chocolate chip cookie."},
  {id:37,cat:"Food & Movies",sub:"Delicious Treats",text:"What is the best topping to put on a warm brownie?"},
  {id:38,cat:"Food & Movies",sub:"Delicious Treats",text:"If you had to eat only one breakfast food forever, what is it?"},
  {id:39,cat:"Food & Movies",sub:"Delicious Treats",text:"Imagine a giant pancake fell from the sky; what happens?"},
  {id:40,cat:"Food & Movies",sub:"Delicious Treats",text:"Describe the smell of cookies baking in the oven."},
  {id:41,cat:"Food & Movies",sub:"Delicious Treats",text:"What is the secret ingredient for the world's best waffles?"},
  {id:42,cat:"Food & Movies",sub:"Delicious Treats",text:"Why is syrup so messy but so good?"},
  {id:43,cat:"Food & Movies",sub:"Delicious Treats",text:"Describe a brownie that has \"everything\" in it (nuts, candy, etc.)."},
  {id:44,cat:"Food & Movies",sub:"Delicious Treats",text:"If you were a chef, what would you name your dessert shop?"},
  // Movies (45-49)
  {id:45,cat:"Food & Movies",sub:"Funny Movies",text:"What is the funniest movie scene you have ever watched?"},
  {id:46,cat:"Food & Movies",sub:"Funny Movies",text:"If you could be a character in a funny movie, who are you?"},
  {id:47,cat:"Food & Movies",sub:"Funny Movies",text:"Why do people like movies that make them laugh?"},
  {id:48,cat:"Food & Movies",sub:"Funny Movies",text:"Describe a movie character who is really clumsy."},
  {id:49,cat:"Food & Movies",sub:"Funny Movies",text:"Write about a movie that was supposed to be scary but was funny."},
  // Colorado (50-62)
  {id:50,cat:"Travel & Places",sub:"Edwards",text:"What is your favorite thing to do outdoors in Edwards?"},
  {id:51,cat:"Travel & Places",sub:"Edwards",text:"Describe the mountains in Edwards during the winter."},
  {id:52,cat:"Travel & Places",sub:"Edwards",text:"If you went on a hike in Edwards, what would you see?"},
  {id:53,cat:"Travel & Places",sub:"Edwards",text:"What is the best place to get a snack in Edwards?"},
  {id:54,cat:"Travel & Places",sub:"Edwards",text:"Describe a perfect summer day in the valley."},
  {id:55,cat:"Travel & Places",sub:"Aspen",text:"What does the town of Aspen look like at night?"},
  {id:56,cat:"Travel & Places",sub:"Aspen",text:"Why is skiing or snowboarding in Aspen so famous?"},
  {id:57,cat:"Travel & Places",sub:"Aspen",text:"Describe the Gondola ride up the mountain."},
  {id:58,cat:"Travel & Places",sub:"Aspen",text:"What is your favorite shop to visit in Aspen?"},
  {id:59,cat:"Travel & Places",sub:"Aspen",text:"If you saw a bear in Aspen, what would you do?"},
  {id:60,cat:"Travel & Places",sub:"Water World",text:"Describe the \"Voyage to the Center of the Earth.\""},
  {id:61,cat:"Travel & Places",sub:"Water World",text:"What is the best slide for racing your friends?"},
  {id:62,cat:"Travel & Places",sub:"Water World",text:"How does the water feel on a 90-degree Denver day?"},
  // Japan & Flying (63-74)
  {id:63,cat:"Travel & Places",sub:"Japan",text:"What is the coolest thing about Tokyo?"},
  {id:64,cat:"Travel & Places",sub:"Japan",text:"Describe the different types of food you can find in Japan."},
  {id:65,cat:"Travel & Places",sub:"Japan",text:"If you visited a temple in Japan, what would it look like?"},
  {id:66,cat:"Travel & Places",sub:"Japan",text:"Why is the \"Bullet Train\" so special?"},
  {id:67,cat:"Travel & Places",sub:"Japan",text:"What is one Japanese word or custom you think is neat?"},
  {id:68,cat:"Travel & Places",sub:"Airplane",text:"What does the world look like from a tiny plane window?"},
  {id:69,cat:"Travel & Places",sub:"Airplane",text:"Describe the \"snack service\" on a long flight."},
  {id:70,cat:"Travel & Places",sub:"Airplane",text:"How do you stay busy when you are stuck in your seat?"},
  {id:71,cat:"Travel & Places",sub:"Airplane",text:"What is the weirdest sound a plane makes?"},
  {id:72,cat:"Travel & Places",sub:"Airplane",text:"Describe the feeling of the wheels hitting the runway."},
  {id:73,cat:"Travel & Places",sub:"Airport",text:"Why are airports always so busy and crowded?"},
  {id:74,cat:"Travel & Places",sub:"Airport",text:"Describe the moving walkways that carry you along."},
  // Sports (75-94)
  {id:75,cat:"Sports & Hobbies",sub:"Tennis",text:"Describe the sound of a tennis ball hitting the racket."},
  {id:76,cat:"Sports & Hobbies",sub:"Tennis",text:"What is the hardest part about serving the ball?"},
  {id:77,cat:"Sports & Hobbies",sub:"Tennis",text:"Why do you have to stay very quiet during a match?"},
  {id:78,cat:"Sports & Hobbies",sub:"Tennis",text:"Describe what it's like to play on a bright blue court."},
  {id:79,cat:"Sports & Hobbies",sub:"Tennis",text:"Who is the fastest tennis player you know?"},
  {id:80,cat:"Sports & Hobbies",sub:"Soccer",text:"What does it feel like to kick a goal for your team?"},
  {id:81,cat:"Sports & Hobbies",sub:"Soccer",text:"Why is the goalie the most important job?"},
  {id:82,cat:"Sports & Hobbies",sub:"Soccer",text:"Describe the grass on a soccer field after it rains."},
  {id:83,cat:"Sports & Hobbies",sub:"Soccer",text:"What is your favorite soccer move or trick?"},
  {id:84,cat:"Sports & Hobbies",sub:"Soccer",text:"Why do soccer players have to run so much?"},
  {id:85,cat:"Sports & Hobbies",sub:"Ultimate Frisbee",text:"How do you throw a frisbee so it stays flat?"},
  {id:86,cat:"Sports & Hobbies",sub:"Ultimate Frisbee",text:"Describe the \"Spirit of the Game.\""},
  {id:87,cat:"Sports & Hobbies",sub:"Ultimate Frisbee",text:"What is the best way to catch a flying disc?"},
  {id:88,cat:"Sports & Hobbies",sub:"Ultimate Frisbee",text:"Imagine making a \"diving\" catch in the grass."},
  {id:89,cat:"Sports & Hobbies",sub:"Ultimate Frisbee",text:"Why is teamwork so important in Ultimate?"},
  {id:90,cat:"Sports & Hobbies",sub:"Pickleball",text:"Why is the name \"Pickleball\" so funny?"},
  {id:91,cat:"Sports & Hobbies",sub:"Pickleball",text:"Describe the \"Kitchen\" and why you can't go in it."},
  {id:92,cat:"Sports & Hobbies",sub:"Pickleball",text:"What does the paddle feel like in your hand?"},
  {id:93,cat:"Sports & Hobbies",sub:"Pickleball",text:"Why is this game becoming so popular lately?"},
  {id:94,cat:"Sports & Hobbies",sub:"Pickleball",text:"Describe a long rally where the ball never hits the ground."},
  // Art & Music (95-104... but we map to 95-100 and extras)
  {id:95,cat:"Sports & Hobbies",sub:"Music",text:"If you could play any instrument, what would it be?"},
  {id:96,cat:"Sports & Hobbies",sub:"Music",text:"Describe your favorite song without saying the name."},
  {id:97,cat:"Sports & Hobbies",sub:"Music",text:"How does music change your mood when you are sad?"},
  {id:98,cat:"Sports & Hobbies",sub:"Music",text:"What would it be like to be a famous rock star?"},
  {id:99,cat:"Sports & Hobbies",sub:"Music",text:"Describe the sound of a loud drum set."},
  {id:100,cat:"Sports & Hobbies",sub:"Art",text:"If you had 1,000 markers, what would you draw?"},
  {id:101,cat:"Sports & Hobbies",sub:"Art",text:"Describe a mess you made while painting something."},
  {id:102,cat:"Sports & Hobbies",sub:"Art",text:"What is the coolest thing you ever made out of clay?"},
  {id:103,cat:"Sports & Hobbies",sub:"Art",text:"Why is it fun to use glitter (even if it's messy)?"},
  {id:104,cat:"Sports & Hobbies",sub:"Art",text:"If you were an artist, would you paint people or nature?"},
  // Random & Silly (105-114)
  {id:105,cat:"Random & Silly",sub:"Colors",text:"Why is the color yellow so bright and happy?"},
  {id:106,cat:"Random & Silly",sub:"Colors",text:"If the sky turned neon green, how would people react?"},
  {id:107,cat:"Random & Silly",sub:"Colors",text:"What is the most \"boring\" color in the world and why?"},
  {id:108,cat:"Random & Silly",sub:"Musical",text:"What is it like to stand on a stage with bright lights?"},
  {id:109,cat:"Random & Silly",sub:"Musical",text:"Imagine you forgot your lines in a play; what do you do?"},
  {id:110,cat:"Random & Silly",sub:"Musical",text:"Describe the costumes in a big school musical."},
  {id:111,cat:"Random & Silly",sub:"Farts",text:"Describe the funniest time someone let a fart go."},
  {id:112,cat:"Random & Silly",sub:"Farts",text:"Why are farts the funniest thing in the whole world?"},
  {id:113,cat:"Random & Silly",sub:"Farts",text:"If farts smelled like flowers, would they still be funny?"},
  {id:114,cat:"Random & Silly",sub:"Bonus",text:"If you could talk to animals, what would you ask a dog?"},
];

// Transitions for generating examples
const transitions = ["First,", "Next,", "Also,", "Then,", "Finally,"];

// Generate a pro example for any prompt
export function generateProExample(prompt) {
  const t = prompt.text;
  const examples = {
    1: "First, I think Pam is the best Brawler for Gem Grab because she can heal her teammates. Next, her turret keeps everyone alive while they collect gems in the middle. Also, her wide attack can hit enemies hiding behind walls. Then, she is tough enough to survive even when the other team rushes at her. Finally, Pam makes it easy for your whole team to stay together and win the match.",
    2: "First, I was playing Brawl Stars when a golden Starr Drop fell from the sky! Next, I clicked on it and it started glowing with rainbow light. Also, the box shook like it was about to explode with awesomeness. Then, it popped open and a brand new Legendary Brawler jumped out doing a victory dance. Finally, I screamed so loud my mom came running to see what happened!",
    3: "First, my favorite skin in Brawl Stars is Werewolf Leon because he looks so cool and scary. Next, when he uses his super and goes invisible, his eyes glow bright yellow in the dark. Also, his fur is dark gray with spooky streaks of silver running through it. Then, every time he attacks, he swipes with giant claws that leave scratch marks on the ground. Finally, the howling sound effect when he wins makes you feel like the king of the wild.",
    4: "First, when my friends and I play together, we always pick Brawlers that work as a team. Next, one of us plays a tank who runs in front, while another stays back and shoots from far away. Also, we use voice chat to call out where the enemies are hiding. Then, if someone on our team gets knocked out, the rest of us cover the area until they come back. Finally, when we win, we all cheer and do a silly victory dance together.",
    5: "First, my new map would be called \"Lava Canyon\" and it would have rivers of hot lava running through the middle. Next, there would be bouncy mushrooms that launch your Brawler high into the air. Also, I would add secret tunnels under the ground that only small Brawlers can fit through. Then, there would be spinning walls that open and close every few seconds to block your shots. Finally, the coolest part would be a giant volcano in the center that erupts and pushes everyone away.",
    11: "First, I believe the best video game ever made is Minecraft because you can do anything you want in it. Next, you can build huge castles, dig deep underground, or explore endless worlds with your friends. Also, the game lets you be super creative with blocks of every color and material. Then, when you get bored of building, you can switch to survival mode and fight scary zombies and creepers. Finally, Minecraft never gets old because there are always new updates with cool stuff to discover.",
    28: "First, you climb into the roller coaster seat and hear the click-click-click as it slowly goes up the giant hill. Next, you grab the bar so tight your knuckles turn white because you know the big drop is coming. Also, your stomach feels like it floats up into your chest when the coaster tips over the edge. Then, the wind blasts your face and you scream so loud you can't even hear your own voice. Finally, when the ride stops, your legs feel like jelly but you immediately want to ride it again!",
    35: "First, I think waffles are way better than pancakes because they have those little squares that hold the syrup perfectly. Next, every single bite of a waffle is crispy on the outside and soft and fluffy on the inside. Also, you can fill the waffle squares with whipped cream, berries, or even chocolate chips. Then, pancakes just get soggy and flat, but waffles stay crunchy and delicious the whole time. Finally, the best part about waffles is that even the smell of them cooking in the waffle iron makes your whole house smell amazing.",
    36: "First, the perfect chocolate chip cookie has to be warm and soft right out of the oven. Next, the edges should be just a little bit crispy while the middle stays gooey and chewy. Also, there need to be so many chocolate chips that every single bite has melted chocolate in it. Then, the cookie should be big enough to fill your whole hand, not one of those tiny ones. Finally, the best part is when you dunk it in a cold glass of milk and the chocolate gets all melty and delicious.",
    45: "First, the funniest movie scene I ever watched was in a cartoon when the character slipped on a banana peel and flew into a cake. Next, everyone in the movie was dressed fancy for a party, which made it even funnier. Also, the character tried to act cool and pretend nothing happened, but frosting was all over their face. Then, a dog ran over and started licking the cake off their head while everyone watched. Finally, I laughed so hard that milk came out of my nose, which made my family laugh even more!",
    50: "First, my favorite thing to do outdoors in Edwards is hike along the trails near the Eagle River. Next, the sound of the water rushing over the rocks makes you feel calm and happy. Also, you can spot cool animals like deer and sometimes even a fox hiding in the trees. Then, in the summer, the wildflowers along the path are purple, yellow, and every color you can imagine. Finally, at the end of the hike, we always stop for ice cream, which is the perfect way to cool down.",
    55: "First, the town of Aspen at night looks like a winter wonderland with tiny lights twinkling everywhere. Next, the shops on Main Street glow warm and golden, making the snow sparkle all around. Also, you can see the dark mountains standing tall behind the buildings like giant sleeping shadows. Then, the stars come out so bright that it feels like you could reach up and grab one. Finally, the whole town feels magical and peaceful, like you stepped inside a snow globe.",
    63: "First, the coolest thing about Tokyo is that the city is filled with flashing neon lights and giant colorful signs everywhere you look. Next, there are amazing arcades with games you have never seen before in your whole life. Also, the trains run perfectly on time and are super fast and clean. Then, you can find the most delicious ramen shops tucked away on tiny little streets. Finally, Tokyo feels like a city from the future where everything is exciting and there is always something new to discover.",
    75: "First, the sound of a tennis ball hitting the racket is a sharp, powerful \"pop\" that echoes across the court. Next, when you hit the ball right in the center of the strings, it feels smooth and perfect in your hands. Also, the sound changes depending on how hard you swing — a soft tap sounds different from a big smash. Then, during a fast rally, the pops go back and forth so quickly it sounds like a drumbeat. Finally, there is nothing better than hearing that perfect \"crack\" when you hit an amazing winning shot.",
    80: "First, kicking a goal for your team feels like the most amazing thing in the whole world. Next, you see the ball fly past the goalie and hit the back of the net, and your heart jumps with excitement. Also, all your teammates come running over to jump on you and celebrate together. Then, the crowd on the sideline starts cheering and clapping, which makes you feel like a superstar. Finally, you can't stop smiling for the rest of the game because you know you helped your team.",
    95: "First, if I could play any instrument, I would pick the electric guitar because it sounds so cool and powerful. Next, I imagine standing on a huge stage and playing a loud solo while everyone cheers. Also, the electric guitar can make so many different sounds, from smooth and soft to wild and crunchy. Then, I would learn all my favorite songs and play them really loud in my room with the amp turned all the way up. Finally, being a guitar player would be awesome because you can start a band with your friends and rock out together.",
    105: "First, yellow is the brightest color because it looks just like the sun shining on a warm summer day. Next, when you see yellow, it makes you think of happy things like sunflowers, lemonade, and smiley faces. Also, yellow stands out more than any other color, so it is always the first one you notice. Then, wearing something yellow can actually make other people smile because it is such a cheerful color. Finally, I think yellow is the happiest color in the world because it reminds us that every day can be bright and fun.",
    111: "First, the funniest time someone let a fart go was when my dad was doing yoga in the living room. Next, he was doing a stretch where you bend all the way forward, and suddenly the loudest noise came out! Also, my dog got so scared that she jumped off the couch and ran under the table. Then, my dad tried to pretend it was the yoga mat making the noise, but nobody believed him. Finally, we all laughed so hard that tears were rolling down our faces and we could not stop for five whole minutes.",
  };
  if (examples[prompt.id]) return examples[prompt.id];
  // Fallback: generate a generic but topical example
  const topic = prompt.text.replace(/\?$/, "").toLowerCase();
  return `First, this is a really interesting topic to think about when it comes to ${prompt.sub.toLowerCase()}. Next, there are so many cool details that make this subject fun to write about. Also, when you really think about it, everyone has a different opinion and that makes it exciting. Then, the best writers use their own experiences and feelings to make their writing come alive. Finally, I hope you enjoy writing about this topic as much as I enjoyed thinking about it!`;
}

// Generate encouraging feedback for student writing
export function generateFeedback(prompt, studentText) {
  const sentences = studentText.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const count = sentences.length;
  const hasTrans = /first|next|also|then|finally|after that|because|however/i.test(studentText);
  const longEnough = studentText.length > 80;

  let praise1, critique, praise2;

  if (count >= 5) {
    praise1 = "🌟 Great job, writer! You wrote five awesome sentences and that shows real effort and focus!";
  } else {
    praise1 = `🌟 Nice start! You wrote ${count} sentence${count !== 1 ? 's' : ''} and I can see you are working hard!`;
  }

  if (!hasTrans) {
    critique = "💡 Coach's Tip: Try adding transition words like \"First,\" \"Next,\" \"Also,\" \"Then,\" and \"Finally\" to connect your ideas. This will make your writing flow smoothly like a river!";
  } else if (!longEnough) {
    critique = "💡 Coach's Tip: You used some great transitions! Now try to add a few more details to each sentence. Can you describe what things looked like, sounded like, or how they made you feel?";
  } else {
    critique = "💡 Coach's Tip: Your transitions are smooth and your details are solid! Next time, try to surprise the reader with an unexpected detail or a fun comparison — that's what makes writing extra special.";
  }

  if (count >= 5 && hasTrans && longEnough) {
    praise2 = "🏆 You absolutely crushed it! Your writing flows beautifully and your ideas are creative and fun to read. Keep writing like this and you'll be a pro in no time!";
  } else if (count >= 5) {
    praise2 = "🏆 You're doing an amazing job! You have the right number of sentences, and with a little more practice on transitions, you'll be writing like a champion. Keep it up!";
  } else {
    praise2 = "🏆 You're on the right track! Every great writer started just like you. Keep practicing and you'll see your writing get stronger every single day!";
  }

  return { praise1, critique, praise2 };
}

// Category metadata
export const categories = [
  { name: "Video Games & Fun", emoji: "🎮", color: "#fd79a8", desc: "Brawl Stars, Gaming, Arcades & Parks" },
  { name: "Food & Movies", emoji: "🍪", color: "#e17055", desc: "Yummy Treats & Funny Films" },
  { name: "Travel & Places", emoji: "✈️", color: "#fdcb6e", desc: "Colorado, Japan & Adventures" },
  { name: "Sports & Hobbies", emoji: "⚽", color: "#00b894", desc: "Tennis, Soccer, Frisbee, Music & Art" },
  { name: "Random & Silly", emoji: "🤪", color: "#74b9ff", desc: "Colors, Musicals & LOL Stuff" },
];

export default prompts;
