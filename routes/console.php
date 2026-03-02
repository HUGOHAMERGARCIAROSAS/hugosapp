<?php

use Illuminate\Support\Facades\Schedule;

// Enviar notificaciones cada hora
Schedule::command('notifications:send')->hourly();
