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
        Schema::table('cadetes', function (Blueprint $table) {
            $table->boolean('desactivado')->after('tutor_id')->default(false);
        });

        Schema::table('cuotas', function (Blueprint $table) {
            $table->boolean('desactivado')->after('fecha_vencimiento')->default(false);
        });

        Schema::table('tutores', function (Blueprint $table) {
            $table->boolean('desactivado')->after('direccion')->default(false);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cadetes', function (Blueprint $table) {
            $table->dropColumn('desactivado');
        });

        Schema::table('cuotas', function (Blueprint $table) {
            $table->dropColumn('desactivado');
        });

        Schema::table('tutores', function (Blueprint $table) {
            $table->dropColumn('desactivado');
        });
    }
};
