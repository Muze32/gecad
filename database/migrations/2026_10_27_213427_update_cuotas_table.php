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
        Schema::table('cuotas', function (Blueprint $table) {
            $table->dropColumn('periodo');
            $table->dropColumn('fecha_pendiente');
            $table->unsignedTinyInteger('mes')->after('monto');
            $table->unsignedSmallInteger('anio')->change();
            $table->unsignedTinyInteger('anio_cursado')->after('anio');

            $table->unique(['mes', 'anio', 'anio_cursado']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cuotas', function (Blueprint $table) {
            $table->dropUnique(['mes', 'anio', 'anio_cursado']);

            $table->string('periodo', 10);
            $table->date('fecha_pendiente');
            $table->dropColumn('mes');
            $table->unsignedTinyInteger('anio')->change();
            $table->dropColumn('anio_cursado');
        });
    }
};
