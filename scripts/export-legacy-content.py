"""Read published CERSGIS portal content from Django.

Run on the legacy host with cwd set to the project and
DJANGO_SETTINGS_MODULE=cersgis.settings (see pull-legacy-content.sh).
The output is JSON on stdout. This script never writes to the legacy server.
"""

from __future__ import print_function

import datetime
import json
import os
import sys

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "cersgis.settings")
import django

django.setup()
from portal import models


def clean(value):
    if isinstance(value, (datetime.date, datetime.datetime, datetime.time)):
        return value.isoformat()
    return value


def export_model(name, model_name, text_fields, file_fields):
    model = getattr(models, model_name)
    available = set(field.name for field in model._meta.fields)
    if "publish" not in available:
        raise ValueError("%s has no publish field; refusing to export unfiltered records" % model_name)
    missing = (set(text_fields) | set(file_fields)) - available
    if missing:
        print("%s: missing optional fields %s" % (model_name, ", ".join(sorted(missing))), file=sys.stderr)

    records = []
    for obj in model.objects.filter(publish=True).order_by("pk").iterator():
        fields = dict((field, clean(getattr(obj, field))) for field in text_fields if field in available)
        for field in file_fields:
            if field in available:
                attached = getattr(obj, field)
                fields[field] = attached.name if attached else ""
        records.append({"id": obj.pk, "fields": fields})
    return name, records


content = (
    ("blog", "Blog", ("title", "text_summary", "full_text", "blog_date", "system_date"), ("image", "image2")),
    ("gallery", "Gallery", ("title", "component_description", "tag", "system_date"), ("image",)),
    ("maps", "MapCatalog", ("title", "map_description", "map_date", "system_date"), ("map_image",)),
    (
        "projects",
        "ProjectCatalog",
        ("title", "project_description", "application_developer", "client", "application_link", "project_date", "project_id", "system_date"),
        ("icon", "image"),
    ),
    ("homepage_slider", "HomePage_slider", ("description", "system_date"), ("image",)),
    (
        "homepage_products",
        "HomePage_products",
        ("title", "description", "description2", "product_link", "system_date"),
        ("image",),
    ),
    ("homepage_services", "HomePage_services", ("service", "description", "icon_class", "system_date"), ()),
    ("homepage_who_we_are", "HomePage_whoWeAre_text", ("who_we_are", "system_date"), ()),
    ("homepage_who_we_are_image", "HomePage_whoWeAre_image", ("description", "system_date"), ("image",)),
    ("remote_sensing", "RemoteSensing", ("title", "component_description", "system_date"), ("image",)),
    ("remote_sensing_intro", "RemoteSensing_intro", ("introduction", "system_date"), ()),
    ("gis_and_gps", "GIS_and_GPS", ("title", "component_description", "system_date"), ("image",)),
    ("team", "Teams", ("name", "designation", "email", "order_number", "system_date"), ("image",)),
)
data = {}
for spec in content:
    key, records = export_model(*spec)
    data[key] = records
json.dump({"format": "cersgis-portal-published-v2", "data": data}, sys.stdout, ensure_ascii=True)
sys.stdout.write("\n")