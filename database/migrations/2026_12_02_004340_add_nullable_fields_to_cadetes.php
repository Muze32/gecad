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
            $table->string('email', 150)->nullable()->change();
            $table->string('telefono', 20)->nullable()->change();
            $table->string('direccion_cursado')->nullable()->change();
            $table->string('direccion_real')->nullable()->change();
            $table->foreignId('tutor_id')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cadetes', function (Blueprint $table) {
            $table->string('email', 150)->change();
            $table->string('telefono', 20)->change();
            $table->string('direccion_cursado')->change();
            $table->string('direccion_real')->change();
            $table->foreignId('tutor_id')->change();
        });
    }
};
