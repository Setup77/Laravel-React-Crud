<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory; // <-- Ajoutez cette ligne
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    use HasFactory; // <-- Ajoutez cette ligne ici

    protected $fillable = [
        'first_name', 
        'last_name', 
        'email'
    ];
}
