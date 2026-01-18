<script lang="ts">
  import { fade, fly } from "svelte/transition";
  import { getGrade } from "./lib/util";

  let tugas = $state<number>(0.0);
  let praktikum = $state<number>(0.0);
  let uts = $state<number>(0.0);
  let uas = $state<number>(0.0);
  let nilaiakhir = $state<number>(0);
  let isPraktikum = $state<boolean>(false);

  const clampValue = (value: number): number => {
    return Math.max(0, Math.min(100, value));
  };

  const hitungNA = () => {
    // Validate and clamp all values
    tugas = clampValue(tugas);
    uts = clampValue(uts);
    uas = clampValue(uas);
    if (isPraktikum) {
      praktikum = clampValue(praktikum);
      let tn = (2 * tugas + 3 * uts + 4 * praktikum + 6 * uas) / 15;
      nilaiakhir = Math.round(tn);
    } else {
      let tn = (2 * tugas + 3 * uts + 5 * uas) / 10;
      nilaiakhir = Math.round(tn);
    }
  };
</script>

<main class="flex flex-col p-2 w-full sm:w-md mx-auto justify-center">
  <div class="flex mx-auto justify-between items-center mt-7 mb-5">
    <img alt="logo UHO" src="/uho.png" class="w-20" />
    <div class="ml-2">
      <h1 class="text-2xl font-bold text-blue-800">Kalkulator Nilai Akhir</h1>
      <h2 class="font-semibold">Universitas Halu Oleo</h2>
    </div>
  </div>

  <div>
    <div onchange={hitungNA} class="flex flex-col px-2">
      <div class="my-2 flex gap-2 items-center">
        <input
          id="ispraktikum"
          type="checkbox"
          class=""
          bind:checked={isPraktikum}
        />
        <label for="ispraktikum" class="font-semi text-xl"
          >mata kuliah praktikum</label
        >
      </div>
      <div class="my-2 flex justify-between items-center">
        <label for="tugas" class="font-semi text-xl"
          >Tugas ({isPraktikum ? "2/15" : "2/10"})</label
        >
        <input
          id="tugas"
          type="number"
          class="w-25 border rounded p-2 text-center text-xl"
          step="0.01"
          bind:value={tugas}
        />
      </div>
      {#if isPraktikum}
        <div in:fade out:fade class="my-2 flex justify-between items-center">
          <label for="praktikum" class="font-semi text-xl"
            >Praktikum (4/15)</label
          >
          <input
            id="praktikum"
            type="number"
            class="w-25 border rounded p-2 text-center text-xl"
            step="0.01"
            bind:value={praktikum}
          />
        </div>
      {/if}
      <div class="my-2 flex justify-between items-center">
        <label for="uts" class="font-semi text-xl"
          >UTS ({isPraktikum ? "3/15" : "3/10"})</label
        >
        <input
          id="uts"
          type="number"
          class="w-25 border rounded p-2 text-center text-xl"
          step="0.01"
          bind:value={uts}
        />
      </div>
      <div class="my-2 flex justify-between items-center">
        <label for="uas" class="font-semi text-xl"
          >UAS ({isPraktikum ? "6/15" : "5/10"})</label
        >
        <input
          id="uas"
          type="number"
          class="w-25 border rounded p-2 text-center text-xl"
          step="0.01"
          bind:value={uas}
        />
      </div>
      <div class="flex justify-center">
        <button
          class="px-6 py-2 text-white rounded font-semibold bg-amber-500 hover:bg-amber-100 text-center"
          >Hitung</button
        >
      </div>
      <div class="my-2 flex justify-between items-center">
        <label for="na" class="font-bold text-xl">Nilai Akhir</label>
        <div in:fade class="w-25 text-center text-xl font-bold">
          {nilaiakhir} ({getGrade(nilaiakhir)})
        </div>
      </div>
    </div>
  </div>
</main>
