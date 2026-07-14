from setuptools import setup, find_packages

with open("requirements.txt") as f:
    install_requires = f.read().strip().split("\n")

setup(
    name="refont",
    version="0.0.1",
    description="Custom font switcher for Frappe/ERPNext (Arabic Google Fonts)",
    author="IT Unit",
    author_email="it@example.com",
    packages=find_packages(),
    zip_safe=False,
    include_package_data=True,
    install_requires=install_requires,
)
