import { Injectable } from '@nestjs/common';
import { Student } from './student.interface';

@Injectable()
export class StudentsService {
    private students: Student[] = [];
    // private idCounter = 1; // auto increment id

    create(data: Student): Student {
        this.students.push(data);
        return data;
    }  

    findAll(): Student[] {
        return this.students;
    }

    findOne(nisn: string){
        const student = this.students.find(student => student.nisn === nisn);
        if(!student) throw new Error('Student not found');
        return student;
    }

    update(nisn: string){
        const index = this.students.findIndex((s) => s.nisn === nisn);
        if(index === -1) throw new Error('Student not found');
        return `Siswa dengan NISN ${nisn} berhasil di update`;
    }

    remove(nisn: string){
        const index = this.students.findIndex((s) => s.nisn === nisn);
        if(index === -1) throw new Error('Student not found');
        return `Siswa dengan NISN ${nisn} berhasil di hapus`;
    }


}
