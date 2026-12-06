import math
def calcular_cuota(capital:float,tasa:float,meses:int)->str:
    """Calcula cuota fija en USD con capital financiado, tasa nominal anual porcentual y meses."""
    if not (0<capital<=1e9 and 0<=tasa<=100 and 1<=meses<=600):
        return 'Revisa capital, tasa (0 a 100 %) y plazo (1 a 600 meses).'
    i=tasa/1200
    pago=capital*i/(-math.expm1(-meses*math.log1p(i))) if i else capital/meses
    return f'Cuota mensual estimada: USD {pago:,.2f}\nCapital: USD {capital:,.2f} · Tasa nominal anual: {tasa:g} % · {meses} meses\nTotal: USD {pago*meses:,.2f} · Intereses: USD {pago*meses-capital:,.2f}\nSimulación sin seguros ni comisiones.'
