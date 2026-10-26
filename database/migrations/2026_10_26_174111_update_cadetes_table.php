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
            $table->dropColumn('email_tutor');
            $table->string('direccion_cursado')->after('telefono');
            $table->string('direccion_real')->after('direccion_cursado');
            $table->foreignId('tutor_id')->after('estado_id')->constrained('tutores');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cadetes', function (Blueprint $table) {
            $table->dropForeign(['tutor_id']);
            $table->string('email_tutor', 150);

            $table->dropColumn([' direccion_cursado', 'direccion_real']);
            $table->dropColumn('tutor_id');
        });
    }
};
