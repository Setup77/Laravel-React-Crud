<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Schema; //--évite problème de migration mysql

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
    Schema::defaultStringLength(191); //--évite problème de migration mysql
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
     // Schema::defaultStringLength(191); //--évite problème de migration mysql
    }
}
