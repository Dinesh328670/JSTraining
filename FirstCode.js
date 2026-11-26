class Stud{
    id;
    name;
    #salary=20000;
    constructor(id,name,salary){
        this.id=id;
        this.name=name;
        this.#salary=salary;
    }
    getData(){
        console.log(this.#salary);
        
    }
    setData(salary){
        this.#salary=salary;
        console.log(salary);
        
    }
}
let s1= new Stud(101,"Dinesh");
s1.getData();
s1.setData(30000)
