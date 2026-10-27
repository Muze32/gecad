<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    /*TODO: validar que no se puedan ingresar dos cuotas del mismo año y mismo periodo/mes */
    public function up(): void
    {
        Schema::table('cuotas', function(Blueprint $table) {
            $table->dropColumn('periodo');
            $table->dropColumn('fecha_pendiente');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cuotas', function(Blueprint $table) {
            $table->string('periodo', 10);
            $table->date('fecha_pendiente');
        });
    }
};
