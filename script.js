/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  console.log(
    arr
      .filter((person) => person.profession === "developer")
      .map((person) => person.name)
  );
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log

  arr.forEach((person) => {
    if (person.profession === "developer") {
      console.log(person.name);
    }
  });

}

function addData() {
  //Write your code here, just console.log
  const newperson={ id: 4, name: "harry", age: "20", profession: "intern" };
  arr.push(newperson);
  console.log(arr);

}

function removeAdmin() {
  //Write your code here, just console.log
  arr=arr.filter((person)=>person.profession!=="admin");
  console.log(arr);
}

function concatenateArray() {
  //Write your code here, just console.log
  const newArray = [
    {id:5, name:"robert", age:"22", profession:"developer"},
    {id:6, name:"emily", age:"21", profession:"designer"},
    {id:7, name:"david", age:"23", profession:"manager"}
  ];
  const concatenateArrays = arr.concat(newArray);
  console.log(concatenateArrays);
}

PrintDeveloperbyMap();
PrintDeveloperbyForEach();
addData(); 
removeAdmin();
concatenateArray();