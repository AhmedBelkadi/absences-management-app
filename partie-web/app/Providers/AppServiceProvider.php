<?php

namespace App\Providers;

use App\Http\repositories\implementations\AbsenceRepository;
use App\Http\repositories\interfaces\IAbsenceRepository;
use App\Http\Services\implementations\AbsenceService;
use App\Http\Services\interfaces\IAbsenceService;
use Illuminate\Pagination\Paginator;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(IAbsenceService::class, AbsenceService::class);
        $this->app->bind(IAbsenceRepository::class, AbsenceRepository::class);

    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Paginator::useBootstrapFive();
    }
}
