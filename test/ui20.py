"""Shared by the browser tests since 1.20: solutions start open, and the page actions sit behind one ⋯ button."""
from playwright.sync_api import Browser, Locator, Page
_nc = Browser.new_context
def nc(self, *a, **k): c = _nc(self, *a, **k); c.set_default_timeout(8000); return c
Browser.new_context = nc
_rl = Page.reload
def rl(self, *a, **k): self.evaluate("()=>{if(localStorage.getItem('tol.lab.sto')==null)localStorage.setItem('tol.lab.sto','1')}"); return _rl(self, *a, **k)
Page.reload = rl
_cl = Locator.click
def cl(self, *a, **k):
    s = str(self)
    if any(x in s for x in ('.pg-o', '.pg-s', '.pg-a')):
        m = self.page.locator('.pg-m')
        if m.count() and not self.page.locator('.pg-pop:not([hidden])').count(): _cl(m)
    return _cl(self, *a, **k)
Locator.click = cl
