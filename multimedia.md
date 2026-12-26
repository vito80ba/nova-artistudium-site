---
layout: default
title: Ascolta e guarda
larga: true
classe: multimedia
descrizione: Le foto dei cori e i CD di Nova Artistudium da ascoltare.
---
<section>
  <h2>Gallerie fotografiche</h2>
  <ul class="foto-lista">
    {% for c in site.data.cori %}
    <li><a href="{{ c.galleria }}"><img src="{{ c.foto }}" alt=""><h3>{{ c.nome }}</h3></a></li>
    {% endfor %}
  </ul>
</section>
<section>
  <h2>Estratti audio</h2>
  <ul class="dischi-lista">
    {% for d in site.data.cd %}
    <li><a href="{{ d.url }}"><img src="{{ d.cover }}" width="695" height="695" alt="" loading="lazy"><h3>{{ d.titolo }}</h3>CD, {{ d.anno }}</a></li>
    {% endfor %}
  </ul>
</section>
