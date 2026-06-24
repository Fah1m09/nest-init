import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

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
    findAll(){
        return this.profiles;
    }
    findOne(id: string){
        return this.profiles.find(profile => profile.id === id);
    }
    create(name: string, description: string){
        const newProfile = {
            id: randomUUID(),
            name,
            description
        };
        this.profiles.push(newProfile);
        return newProfile;
    }
    put(id: string, name: string, description: string){
        const profileIndex = this.profiles.findIndex(profile => profile.id === id); 
        if (profileIndex !== -1) {
            this.profiles[profileIndex] = { ...this.profiles[profileIndex], name, description };
            return this.profiles[profileIndex];
        }
        return null;
    }
    delete(id: string){
        return this.profiles = this.profiles.filter(profile => profile.id !== id);
    }
}
