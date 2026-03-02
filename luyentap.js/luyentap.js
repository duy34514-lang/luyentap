let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];
const phanloai = (array) => {
    let max = 0 ;
    let i = -1 ;
    let newArray = array.filter( p => p.gender == "Nữ") ;
    newArray.forEach((elemen, index) => {
        if (max < elemen.score) {
            max = score ;
            i = index ;
        }
    });
    console.log(index);
    console.log(max);
    
    
    console.log("học sinh điểm số cao nhất là", newArray[i]);
}
phanloai(students) ;
const nhom = ( array) => {
    let newName = [] ;
    for (let index = 0; index < array.length; index++) {
        if (array[index].score >= 5) {
            newName.push(array[index].name) ;
        }
    }
    console.log(newName);
    
    
}
nhom(students) ;
const svnam = (array) => {
    let sum = 0;
    let cnt = 0 ;
    array.forEach((e) => {
        if (e.gender == "Nam") {
            sum += e.score ;
            cnt++ ;
        }
    })
    return sum/cnt ;
    
}
console.log("diem trung bình sinh viên nam là", svnam(students));

