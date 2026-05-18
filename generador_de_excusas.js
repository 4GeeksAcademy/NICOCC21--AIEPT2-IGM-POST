const who = [
	{ name: "Radamel Falcao", image: "https://imgs.search.brave.com/_s_WZYhDJVbvsfRYCRCTcMqzo1gOsPQGaXJIj5Aq-vU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/aHNibm90aWNpYXMu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDI1LzEwL2ZhbGNh/by5qcGVn" },
	{ name: "Iker Casillas", image: "https://imgs.search.brave.com/h470Yj_gwnsIbBKbyIZaadGhO58nCmGHU8_HLbqSC-c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDc0/NTM5NTM0L2VzL2Zv/dG8vbWFkcmlkLXNw/YWluLWlrZXItY2Fz/aWxsYXMtb2YtcmVh/bC1tYWRyaWQtcmVh/Y3RzLWR1cmluZy10/aGUtbGEtbGlnYS1t/YXRjaC1iZXR3ZWVu/LXJlYWwtbWFkcmlk/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz1RdUNQRzU1U09t/RVBxaFdBbTQ1X3JV/YktuMkxQZm0yN0pB/NTc4UFpCQmpBPQ" },
	{ name: "Pierluigi Collina", image: "https://imgs.search.brave.com/rFqMgYpun4jMuzbc1vBz5n4JdRyIb_lhg5Furu6F9UM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vZnV0Ym9s/cmV0cm8uZXMvd3At/Y29udGVudC91cGxv/YWRzLzIwMjAvMDIv/dGVsZW11bmRvZGVw/b3J0ZXMuanBnP3Jl/c2l6ZT02OTYsMzky/JnNzbD0x" },
	{ name: "Pep Guardiola", image: "https://imgs.search.brave.com/77xHyL73UYu9csLvSKDLh9q3XLit7O8OckBW2tytBBg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZW5lczIubXVuZG9k/ZXBvcnRpdm8uY29t/L2ZpbGVzL29nX3Ro/dW1ibmFpbC9maWxl/cy9mcC91cGxvYWRz/LzIwMjYvMDMvMTMv/NjliNDBmM2VmM2I2/OC5yX2QuNzcxLTU0/NS04MDM4LmpwZWc" },
	{ name: "Ronaldinho", image: "https://imgs.search.brave.com/Kf0S8yUwMJoBVVx638fHE2nJJLEDPs6HjEtPct8Qylk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTE5/MzQ1ODIwNC9lcy9m/b3RvL2JhcmNlbG9u/YXMtbmV3LWJyYXpp/bGlhbi1zb2NjZXIt/c3Rhci1yb25hbGRp/bmhvLWJhbGFuY2Vz/LXRoZS1iYWxsLW9u/LWhpcy1oZWFkLWR1/cmluZy1oaXMuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPUk3/NEc3VjJlMGtFVUVO/VWs0ODI1RGdQUlRm/UWNCNWZiSjNqeWJt/dXdmS1E9" },
	{ name: "Los hooligans", image: "https://imgs.search.brave.com/ni94DvnYxkYTxlS3I7fO_FIR3OXhShb3_LuihZOsWK0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/c2hvcGlmeS5jb20v/cy9maWxlcy8xLzE3/NTIvMDUwNy9maWxl/cy9ob29saWdhbnNf/ZXN0YWRpb180ODB4/NDgwLndlYnA_dj0x/NzI0MzIxOTcz" }
];

const action = [
	"pidio el cambio por una molestia muscular",
	"llego tarde por el trafico",
	"se olvido las espinilleras",
	"resbalo en la entrada en calor",
	"se desubico con una decision arbitral",
	"salio tarde de la charla tecnica"
];

const what = [
	"en la previa del clasico",
	"durante la entrada en calor",
	"justo antes del pitazo inicial",
	"en el descanso del primer tiempo",
	"cuando iban a cobrar un tiro libre",
	"en la revision de una jugada en el VAR"
];

const when = [
	"hoy por la manana",
	"anoche",
	"hace unos minutos",
	"antes de salir al campo",
	"en la ultima jornada",
	"camino al estadio"
];

const MAX_CYCLES = 10;
let cycleCount = 0;

function getRandomItem(array) {
	return array[Math.floor(Math.random() * array.length)];
}

function updatePhoto(selectedWho) {
	const photoElement = document.getElementById("character-photo");
	const nameElement = document.getElementById("character-name");

	if (photoElement) {
		photoElement.src = selectedWho.image;
		photoElement.alt = `Foto de ${selectedWho.name}`;
		photoElement.hidden = false;
	}

	if (nameElement) {
		nameElement.textContent = selectedWho.name;
	}
}

function resetGeneratorView() {
	const excuseElement = document.getElementById("excuse");
	const photoElement = document.getElementById("character-photo");
	const nameElement = document.getElementById("character-name");

	if (excuseElement) {
		excuseElement.textContent = "";
	}

	if (photoElement) {
		photoElement.src = "";
		photoElement.alt = "";
		photoElement.hidden = true;
	}

	if (nameElement) {
		nameElement.textContent = "";
	}
}

function generateExcuse() {
	if (cycleCount === MAX_CYCLES) {
		resetGeneratorView();
		cycleCount = 0;
		return;
	}

	const selectedWho = getRandomItem(who);
	const excuse = `${selectedWho.name} ${getRandomItem(action)} ${getRandomItem(what)} ${getRandomItem(when)}.`;
	const excuseElement = document.getElementById("excuse");

	if (excuseElement) {
		excuseElement.textContent = excuse;
	}

	updatePhoto(selectedWho);
	cycleCount += 1;
}
 