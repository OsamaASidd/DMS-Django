import mayan
from django.utils.translation import gettext_lazy as _
from mayan.apps.app_manager.apps import MayanAppConfig


class FalconBrandApp(MayanAppConfig):
    app_namespace = "falcon_brand"
    app_url = "falcon_brand"
    has_static_media = True
    name = "falcon_brand"
    verbose_name = _("Falcon-i Branding")

    def ready(self):
        super().ready()
        # White-label core project identity to Falcon-i Pvt Ltd
        mayan.__title__ = 'Falcon-i Pvt Ltd'
        mayan.__copyright__ = '© 2026 Falcon-i (Pvt.) Ltd. All Rights Reserved'
        mayan.__description__ = 'Falcon-i Document Management System'
        mayan.__author__ = 'Falcon-i (Pvt.) Ltd.'
        mayan.__website__ = 'https://falconitracking.com'
