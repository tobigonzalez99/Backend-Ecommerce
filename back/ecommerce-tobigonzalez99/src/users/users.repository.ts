// import { Injectable } from '@nestjs/common';
// import { CreateUserDto } from './dtos/user.dto';

// export interface IUser {
//   id: number;
//   email: string;
//   name: string;
//   password: string;
//   address: string;
//   phone: string;
//   country?: string | undefined;
//   city?: string | undefined;
// }

// @Injectable()
// export class UsersRepository {
//   users: IUser[] = [
//     {
//       id: 1,
//       email: 'jane.doe@example.com',
//       name: 'Jane Doe',
//       password: 'securePass123',
//       address: '123 Maple Street',
//       phone: '+1 555-123-4567',
//       country: 'USA',
//       city: 'New York',
//     },
//     {
//       id: 2,
//       email: 'john.smith@example.com',
//       name: 'John Smith',
//       password: 'johnsPassword321',
//       address: '456 Oak Avenue',
//       phone: '+44 20 7946 0958',
//       country: 'UK',
//       city: 'London',
//     },
//     {
//       id: 3,
//       email: 'maria.gomez@example.com',
//       name: 'María Gómez',
//       password: 'mariaSecret456',
//       address: '789 Avenida Siempre Viva',
//       phone: '+52 55 1234 5678',
//       country: 'Mexico',
//       city: 'Ciudad de México',
//     },
//     {
//       id: 4,
//       email: 'li.wei@example.com',
//       name: 'Li Wei',
//       password: 'liWeiPwd789',
//       address: "'88 Jing'an Road'",
//       phone: '+86 21 1234 5678',
//       country: 'China',
//       city: 'Shanghai',
//     },
//     {
//       id: 5,
//       email: 'natalie.martin@example.com',
//       name: 'Natalie Martin',
//       password: 'natM123!',
//       address: '321 Pine Street',
//       phone: '+33 1 23 45 67 89',
//     },
//   ];

//   getUsers(): IUser[] {
//     return this.users;
//   }

//   findOneBy(id: number): IUser | undefined {
//     return this.users.find((user) => user.id === id);
//   }

//   save(user: CreateUserDto) {
//     const maxId =
//       this.users.length > 0 ? Math.max(...this.users.map((u) => u.id)) : 0;
//     const id = maxId + 1;
//     const newUser: IUser = { id, ...user };
//     this.users.push(newUser);
//     return newUser;
//   }

//   delete(id: number) {
//     const originalLength = this.users.length;
//     this.users = this.users.filter((user: IUser) => user.id !== id);
//     if (this.users.length < originalLength) {
//       return 'Usuario eliminado';
//     } else {
//       return 'Usuario no encontrado';
//     }
//   }
// }
