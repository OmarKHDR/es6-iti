const tips = [
	"Use meaningful variable names.",
	"Keep your code DRY (Don't Repeat Yourself).",
	"Write comments to explain complex logic.",
	"Break large functions into smaller ones.",
	"Use ES6 features like arrow functions and destructuring.",
	"Handle errors gracefully with try/catch.",
	"Test your code regularly.",
	"Use version control like Git.",
	"Optimize for readability over cleverness.",
	"Refactor code to improve performance and maintainability."
];

let currentTip = {index: 0 };

const tipIndexProxy = new Proxy(currentTip, {
	get(target, prop) {
		return target[prop];
	},
	set(target, prop, value) {
		if (prop === "index"){
			target[prop] = (value < 10)? value: 0;
			return true;
		}
		return false;
	}
})


const generator = document.getElementById("generator")
const generateAll = document.getElementById("generate-all")
const autogenerator = document.getElementById("auto-generate")
const tip = document.getElementById("tip");

generator.addEventListener('click', () => {
	if(tipIndexProxy.index != 0) tip.innerHTML += "<br/>" + tips[tipIndexProxy.index]
	else tip.innerHTML = tips[tipIndexProxy.index];
	tipIndexProxy.index ++;
})

autogenerator.addEventListener("click", () => {
	setInterval(() => {
	tipIndexProxy.index ++;
	if(tipIndexProxy.index != 0) tip.innerHTML += "<br/>" + tips[tipIndexProxy.index]
	else tip.innerHTML = tips[tipIndexProxy.index];
	},3000)
})

generateAll.addEventListener('click', () => {
	for (let i of tips) {
		tip.innerHTML += "\n" + i;
	}
})