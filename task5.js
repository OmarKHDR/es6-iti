class Student {
	constructor(name, uni, faculity, grade) {
		this.name = name;
		this.university = uni;
		this.faculity = faculity;
		this.finalGrade = grade;
	}

	printStudentData() {
		console.log(`${this.name} is a student in faculty of ${this.faculity} in university ${this.university}`);
	}
}