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
        Schema::table('tutores', function (Blueprint $table) {
            $table->text('observaciones')->nullable()->after('direccion');
        });

        Schema::table('cadetes', function (Blueprint $table) {
            $table->text('observaciones')->nullable()->after('anio');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tutores', function (Blueprint $table) {
            $table->dropColumn('observaciones');
        });

        Schema::table('cadetes', function (Blueprint $table) {
            $table->dropColumn('observaciones');
        });
    }
};
