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
        Schema::table('cuota_cadete', function (Blueprint $table) {
            $table->timestamp('notificada_at')->after('fecha_pago')->nullable();
        });    
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cuota_cadete', function (Blueprint $table) {
            $table->dropColumn('notificada_at');
        });
    }
};
