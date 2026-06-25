import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id: randomUUID(),
            name: 'Profile 1',
            description: 'Description 1'
        },
        {
            id: randomUUID(),
            name: 'Profile 2',
            description: 'Description 2'
        }
    ];
    findAll() {
        return this.profiles;
    }
    findOne(id: string) {
        const profile = this.profiles.find(profile => profile.id === id);
        if (!profile) {
            throw new NotFoundException('Profile not found');
        }
        return profile;
    }
    create(createProfileDto: CreateProfileDto) {
        const newProfile = {
            id: randomUUID(),
            ...createProfileDto
        };
        this.profiles.push(newProfile);
        return newProfile;
    }
    put(id: string, createProfileDto: CreateProfileDto) {
        const profileIndex = this.profiles.findIndex(profile => profile.id === id);
        if (profileIndex === -1) {
            throw new NotFoundException('Profile not found');
        }
        else {
            this.profiles[profileIndex] = { ...this.profiles[profileIndex], ...createProfileDto };
            return this.profiles[profileIndex];
        }
    }
    delete(id: string) {
        const profileIndex = this.profiles.findIndex(profile => profile.id === id);
        if (profileIndex !== -1) {
            this.profiles = this.profiles.filter(profile => profile.id !== id);
            return 'id deleted successfully';
        }
        throw new NotFoundException('Profile not found') ;
    }
}
