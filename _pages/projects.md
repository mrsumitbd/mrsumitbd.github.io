---
layout: page
title: Research and Development
permalink: /projects/
description: Research projects and the tools I build.
nav: true
nav_order: 2
display_categories: [research, development]
horizontal: false
---

<h2 class="category">Projects</h2>
<hr>

<div class="container-fluid">
  <div class="row">
  {% assign sorted_projects = site.projects | sort: "importance" %}
  {% for project in sorted_projects %}
    {% if project.category == 'research' %}
      <div class="col-12 col-md-6 mb-4">
        {% include projects.liquid %}
      </div>
    {% endif %}
  {% endfor %}
  </div>
</div>

<br>

<h2 class="category">Tools</h2>
<hr>

<div class="container-fluid">
  <div class="row">
  {% assign sorted_projects = site.projects | sort: "importance" %}
  {% for project in sorted_projects %}
    {% if project.category == 'development' %}
      <div class="col-12 col-md-6 mb-4">
        {% include projects.liquid %}
      </div>
    {% endif %}
  {% endfor %}
  </div>
</div>
