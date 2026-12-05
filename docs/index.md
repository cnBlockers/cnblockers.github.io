---
head:
    - - meta
      - http-equiv: refresh
        content: 0; url=/cnblock/
    - - link
      - rel: canonical
        href: https://cnblockers.github.io/cnblock/
---

<!-- Redirects on site links, where the meta refresh does not run -->
<script setup>
import { onMounted } from "vue"
onMounted(() => location.replace("/cnblock/"))
</script>

<a href="/cnblock/">cnBlock</a>
