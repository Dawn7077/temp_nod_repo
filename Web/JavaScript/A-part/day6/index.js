 let name =window.prompt("name please");

 name=name.trim().charAt(0).toUpperCase()+name.trim().slice(1).toLowerCase();
 console.log(name);
 firstname=name.slice(0,name.indexOf(' '));
 lastname=name.slice(name.indexOf(' '));
 console.log(`First name is ${firstname}`);
 console.log(`Last name is ${lastname}`);