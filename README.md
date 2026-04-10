# technical-assessment-2026

Simple task management system built with Laravel, MySQL, Bootstrap, custom CSS, and JavaScript.

## Features

- Create, update, and delete tasks
- Track status: pending, in progress, completed
- Clean Bootstrap-based UI
- Validation with Laravel Form Requests
- Feature tests for core task flows

## Setup

1. Install dependencies:
   - `composer install`
2. Configure `.env` for MySQL database
3. Generate app key:
   - `php artisan key:generate`
4. Run migrations:
   - `php artisan migrate`
5. Start server:
   - `php artisan serve`

## Test

- `php artisan test`
