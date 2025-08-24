let birthYear = prompt("Tug‘ilgan yilingizni kiriting:");

    if (birthYear) {
      let currentYear = new Date().getFullYear();
      let age = currentYear - Number(birthYear);
      
      console.log("Siz " + age + " yoshdasiz ");
      console.log("Siz " + birthYear + " yil tug'ilgansiz");
    } else {
      console.log("Yil kiritilmadi ❌");
    }