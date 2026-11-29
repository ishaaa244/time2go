let selectedDestination = "";

function toggleChat(){

const box =
document.getElementById(
"chatbox"
);

box.classList.toggle(
"hidden"
);

if(!box.classList.contains(
"hidden"
)){
showWelcome();
}

}

function showWelcome(){

document.getElementById(
"chat-content"
).innerHTML =

`

<div class="bot-message">

<h3>🌍 Travel Assistant</h3>

<p>

Welcome aboard!

Where would you like to travel?

</p>

</div>

<button class="option-btn"
onclick="showDestinations()">

Choose Destination

</button>

`;

}

function showDestinations(){

document.getElementById(
"chat-content"
).innerHTML =

`

<div class="bot-message">

<h3>✈️ Select Your Destination</h3>

</div>

<button class="option-btn"
onclick="selectDestination('Bali')">

🌴 Bali

</button>

<button class="option-btn"
onclick="selectDestination('Tokyo')">

🏙 Tokyo

</button>

<button class="option-btn"
onclick="selectDestination('Paris')">

🗼 Paris

</button>

<button class="option-btn"
onclick="selectDestination('Dubai')">

✨ Dubai

</button>

<button class="option-btn"
onclick="selectDestination('Delhi')">

🏛 Delhi

</button>

<button class="option-btn"
onclick="selectDestination('Greece')">

🇬🇷 Greece

</button>

<button class="option-btn"
onclick="selectDestination('Kenya')">

🦁 Kenya

</button>

<button class="option-btn"
onclick="selectDestination('Rome')">

🏛 Rome

</button>

<button class="option-btn"
onclick="selectDestination('New York')">

🗽 New York

</button>

`;

}

function selectDestination(dest){

selectedDestination = dest;

showMainMenu();

}

function showMainMenu(){

document.getElementById(
"chat-content"
).innerHTML =

`

<div class="bot-message">

<h3>

📍 Current Destination

</h3>

<p>

${selectedDestination}

</p>

</div>

<button class="option-btn"
onclick="showBudget()">

💰 Budget Advice

</button>

<button class="option-btn"
onclick="showPacking()">

🎒 Packing Tips

</button>

<button class="option-btn"
onclick="showExperiences()">

✨ Experiences

</button>

<button class="option-btn"
onclick="openDestinationPage()">

🌍 Open Destination Page

</button>

<button class="option-btn"
onclick="showDestinations()">

🔄 Change Destination

</button>

`;

}

function showBudget(){

let text = "";

if(selectedDestination==="Bali")
text="Budget range: ₹35k-₹70k";

if(selectedDestination==="Tokyo")
text="Budget range: ₹70k-₹1.2L";

if(selectedDestination==="Paris")
text="Budget range: ₹80k-₹1.4L";

if(selectedDestination==="Dubai")
text="Budget range: ₹40k-₹1L";

if(selectedDestination==="Delhi")
text="Budget range: ₹10k-₹40k";

if(selectedDestination==="Greece")
text="Budget range: ₹60k-₹1.2L";

if(selectedDestination==="Kenya")
text="Budget range: ₹70k-₹1.5L";

if(selectedDestination==="Rome")
text="Budget range: ₹80k-₹1.3L";

if(selectedDestination==="New York")
text="Budget range: ₹90k-₹1.8L";

document.getElementById(
"chat-content"
).innerHTML =

`

<div class="bot-message">

<h3>
💰 Budget Advice
</h3>

<p>

${text}

</p>

</div>

<button class="option-btn"
onclick="showMainMenu()">

Back

</button>

`;

}

function showPacking(){

const items={

Bali:
["Swimwear","Sunscreen","Sandals"],

Tokyo:
["Power Adapter","Portable WiFi","Walking Shoes"],

Paris:
["Comfortable Shoes","Camera","Jacket"],

Dubai:
["Sunglasses","Light Clothing","Water Bottle"],

Delhi:
["Power Bank","Walking Shoes","Medications"],

Greece:
["Swimwear","Sunscreen","Hat"],

Kenya:
["Safari Hat","Binoculars","Insect Repellent"],

Rome:
["Walking Shoes","Day Bag","Power Adapter"],

"New York":
["Metro Card","Power Bank","Jacket"]

};

let list="";

items[selectedDestination]
.forEach(function(item){

list += `<li>${item}</li>`;

});

document.getElementById(
"chat-content"
).innerHTML =

`

<div class="bot-message">

<h3>

🎒 Packing Tips

</h3>

<ul>

${list}

</ul>

</div>

<button class="option-btn"
onclick="location.href='packinglist.html?dest=${encodeURIComponent(selectedDestination)}'">

Open Checklist

</button>

<button class="option-btn"
onclick="showMainMenu()">

Back

</button>

`;

}

function showExperiences(){

const exp={

Bali:
["Surf Lessons","Temple Tour","Sunset Cruise"],

Tokyo:
["Skytree","Shibuya Tour","Sushi Workshop"],

Paris:
["Eiffel Tower","Louvre Museum","River Cruise"],

Dubai:
["Desert Safari","Burj Khalifa","Yacht Cruise"],

Delhi:
["Red Fort","Street Food Tour","India Gate"],

Greece:
["Santorini Cruise","Acropolis","Island Hopping"],

Kenya:
["Safari","Wildlife Photography","Maasai Village"],

Rome:
["Colosseum","Vatican","Pasta Class"],

"New York":
["Broadway","Statue of Liberty","Central Park"]

};

let list="";

exp[selectedDestination]
.forEach(function(item){

list += `<li>${item}</li>`;

});

document.getElementById(
"chat-content"
).innerHTML =

`

<div class="bot-message">

<h3>

✨ Experiences

</h3>

<ul>

${list}

</ul>

</div>

<button class="option-btn"
onclick="location.href='experiencespage.html?dest=${encodeURIComponent(selectedDestination)}'">

Open Experiences

</button>

<button class="option-btn"
onclick="showMainMenu()">

Back

</button>

`;

}

function openDestinationPage(){

const pages={

"Bali":"bali.html",

"Tokyo":"tokyo.html",

"Paris":"paris.html",

"Dubai":"dubai.html",

"Delhi":"delhi.html",

"Greece":"greece.html",

"Kenya":"kenya.html",

"Rome":"rome.html",

"New York":"newyork.html"

};

location.href =
pages[selectedDestination];

}