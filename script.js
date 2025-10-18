const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event){
    event.preventDefault();
    const nilaiInput = input.value.trim();

    if (input.value.trim() === "") {
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.remove("valid");
        input.classList.add("invalid");
        return;
    } else {
        errorMessage.textContent ="";
        input.classList.remove("invalid");
        input.classList.add("valid");


        const liBaru = document.createElement("li");
        liBaru.textContent = nilaiInput;


        list.append(liBaru);

        input.value = "";
    } 

});
