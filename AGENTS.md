# Componentes de InteraUI

Cada componente nuevo debe poder adaptarse a la marca del consumidor desde su API pública. Sigue el patrón de `src/lib/appearance.js` para ofrecer `className`, `style`, `theme`, `classNames` y `styles`. Expón partes identificables y estados para personalizar colores, tipografía, bordes, radios, sombras, espaciado, iconos y movimiento. Permite traducir textos y etiquetas accesibles. Si hay exportaciones visuales, aplica la personalización también al archivo generado.

Conserva un diseño predeterminado usable. Documenta las partes y opciones en los tipos públicos. Antes de entregar, comprueba el aspecto por defecto y una personalización externa, incluyendo teclado, móvil y estados interactivos.
