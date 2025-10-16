var websiteList = []
var websiteName = document.getElementById("websiteName")
var websiteURL = document.getElementById("websiteURL")
var tag = document.getElementById("tag")
if (localStorage.getItem("storeWebsite") != null) {
    websiteList = JSON.parse(localStorage.getItem("storeWebsite"))
    display(websiteList)
}
var submitBTN = document.querySelector(".submit")
submitBTN.addEventListener("click", addWebsite)
function addWebsite() {
    if (validate(websiteName) && validate(websiteURL)) {
        var website = {
            name: websiteName.value,
            url: websiteURL.value
        }
        websiteList.push(website)
        localStorage.setItem("storeWebsite", JSON.stringify(websiteList))
        clearInput()
        display(websiteList)
    } else {
        window.alert("Site Name or Url is not valid, Please follow the rules below ")
    }
}
function clearInput() {
    websiteName.value = ""
    websiteURL.value = ""
    websiteName.classList.remove("is-valid", "is-invalid");
    websiteURL.classList.remove("is-valid", "is-invalid");
}
var nameInput = document.querySelector(".name")
nameInput.addEventListener("input", function () {
    validate(this);
});
var URLInput = document.querySelector(".urlInput")
URLInput.addEventListener("input", function () {
    validate(this);
});
function validate(put) {
    var regex = {
        websiteName: /^\w{3,}$/,
        websiteURL: /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&=]*)/
    }
    if (regex[put.id].test(put.value)) {
        put.classList.add("is-valid");
        put.classList.remove("is-invalid");
        return true;
    }
    else {
        put.classList.remove("is-valid");
        put.classList.add("is-invalid");
        return false;
    }
}
function display(array) {
    var x = "";

    for (var i = 0; i < websiteList.length; i++) {
        array[i]
        x += `  <div class="col-3 text-center border-bottom">
                    <p>${i + 1}</p>
                </div>
                <div class="col-3 text-center border-bottom">
                    <p>${array[i].name}</p>
                </div>
                <div class="col-3 text-center border-bottom">
                    <a class="btn btn-success" href="${array[i].URL}"><i class="fa-solid fa-eye"></i> visit</a>
                </div>
                <div class="col-3 text-center border-bottom">
                    <button type="button" onclick="deletewebsite(${i})" class="btn btn-danger delete"><i class="fa-solid fa-trash"></i> delete</button>
                </div>`
    }
    document.getElementById("rowdata").innerHTML = x
}
var delteBTN = document.querySelector(".delete")
delteBTN.addEventListener("click", function () {
    deletewebsite(i);
});
function deletewebsite(num) {
    websiteList.splice(num, 1)
    localStorage.setItem("storeWebsite", JSON.stringify(websiteList))
    display(websiteList)
}