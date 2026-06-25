import {  Controller, Get, Query, Param, Post, Body, Patch, Put, Delete } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { ProfilesService } from './profiles.service';


@Controller('profiles')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) { }
    // get / profile
    @Get()
    findAll(@Query('name') name: string) {
        this.profilesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        this.profilesService.findOne(id);
    }

    @Post()
    create(@Body() CreateProfileDto: CreateProfileDto) {
        this.profilesService.create(CreateProfileDto);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() CreateProfileDto: CreateProfileDto
    ) {
        this.profilesService.put(id, CreateProfileDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        this.profilesService.delete(id);
    }
}
