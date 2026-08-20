
function upDate(previewPic) {
	document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
	document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo() {
	document.getElementById("image").style.backgroundImage = "url('')";
	document.getElementById("image").innerHTML = "Hover over an image below to display here.";
}


function addTabIndex() {
	console.log("addTabIndex event fired");

	var images = document.getElementsByClassName("preview");

	for (var i = 0; i < images.length; i++) {
		images[i].setAttribute("tabindex", "0");
	}
}