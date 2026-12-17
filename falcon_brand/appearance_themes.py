from django.utils.translation import gettext_lazy as _

from mayan.apps.appearance.classes import Theme

theme_falcon = Theme(
    default=False,
    label=_('Falcon-i Corporate'),
    name='falcon_corporate',
    stylesheet='appearance_bootstrap/node_modules/bootswatch/dist/flatly/bootstrap.min.css'
)

