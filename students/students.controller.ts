import { Controller, Get, Post, Put, Delete, Param, Body, Patch } from '@nestjs/common';
import { StudentsService } from './students.service';
import type { Student } from './student.interface';

@Controller('students')
export class StudentsController {
    constructor(private readonly studentsService: StudentsService) {}

    @Get()
    findAll(): Student[] {
        return this.studentsService.findAll();
    }

    @Post()
    create(@Body() data: Student){
        return this.studentsService.create(data);
    }

    @Get(':nisn')
    findOne(@Param('nisn') nisn: string){
        return this.studentsService.findOne(nisn);
    }

    @Patch(':nisn')
    update(@Param('nisn') nisn: string){
        return this.studentsService.update(nisn);
    }

    @Delete(':nisn')
    remove(@Param('nisn') nisn: string){
        return this.studentsService.remove(nisn);
    }

}
