<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cadetes', function (Blueprint $table) {
            $table->id();
            $table->string('dni', 12)->unique();
            $table->string('apellido', 100);
            $table->string('nombre', 100);
            $table->string('email', 150)->unique();
            $table->string('email_tutor', 150);
            $table->string('telefono', 20)->unique();
            $table->unsignedTinyInteger('anio');
            $table->foreignId('estado_id')->constrained('estado_cadetes')->cascadeOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cadetes');
    }
};
