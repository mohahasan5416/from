function showData() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;

  document.getElementById("result").innerText =
    "Name: " + name + ", Age: " + age;
}
