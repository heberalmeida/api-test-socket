<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $name  = env('ADMIN_NAME', 'Heber Almeida');
        $email = env('ADMIN_EMAIL', 'heber@email.com');
        $pass  = env('ADMIN_PASSWORD', '123456');

        User::updateOrCreate(
            ['email' => $email],
            [
                'name'              => $name,
                'password'          => Hash::make($pass),
                'email_verified_at' => now(),
            ]
        );
    }
}
