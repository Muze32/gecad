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
        Schema::create('cuota_cadete', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cuota_id')->constrained('cuotas');
            $table->foreignId('cadete_id')->constrained('cadetes');
            $table->foreignId('estado_id')->default(2)->constrained('estado_cuotas'); 
            $table->date('fecha_pago')->nullable();
            $table->timestamps();
            $table->unique(['cadete_id', 'cuota_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cuota_cadete');
    }
};
