import { HttpCode, HttpStatus, Controller, Get, Query, Param, Post, Body, Patch, Put, Delete } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { ProfilesService } from './profiles.service';


@Controller('profiles')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) {}
    // get / profile
    @Get()
    findAll(@Query('name') name: string) {
        return this.profilesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.profilesService.findOne(id);
    }

    @Post()
    create(@Body() CreateProfileDto: CreateProfileDto) {
        return this.profilesService.create(CreateProfileDto.name, CreateProfileDto.description);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() CreateProfileDto: CreateProfileDto
    ) {
        return this.profilesService.put(id, CreateProfileDto.name, CreateProfileDto.description);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string) {
        return this.profilesService.delete(id);
    }
}
