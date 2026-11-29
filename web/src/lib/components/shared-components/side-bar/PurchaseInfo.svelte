<script lang="ts">
  import { OpenQueryParam } from '#lib/constants.ts';
  import { authManager } from '#lib/managers/auth-manager.svelte.ts';
  import { Route } from '#lib/route.ts';
  import { SupporterBadge } from '@immich/ui';
  import { goto } from '$app/navigation';
</script>

<!-- Pixly: no purchase prompt; billing is handled by Pixly -->
<div class="license-status ps-4 text-sm">
  {#if authManager.isPurchased && authManager.preferences.purchase.showSupportBadge}
    <button
      onclick={() => goto(Route.userSettings({ isOpen: OpenQueryParam.PURCHASE_SETTINGS }))}
      class="mt-2 w-full"
      type="button"
    >
      <SupporterBadge size="small" effect="always" />
    </button>
  {/if}
</div>
