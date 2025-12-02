# Guía de Configuración para XAMPP (Email y Base de Datos)

Para que el formulario de contacto funcione correctamente (guarde en base de datos y envíe correos), sigue estos pasos:

## 1. Configuración de Base de Datos (MySQL)

1.  Abre **XAMPP Control Panel** e inicia **Apache** y **MySQL**.
2.  Ve a [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
3.  Haz clic en la pestaña **Importar**.
4.  Selecciona el archivo `C:\xampp\htdocs\LOISLIVE\Loislive\backend\contact_db.sql`.
5.  Haz clic en **Continuar**.
    *   Esto creará la base de datos `loislive_db` y la tabla `contacts`.

## 2. Configuración de Envío de Correos (SMTP Hostinger)

Para que XAMPP pueda enviar correos usando tu cuenta de Hostinger, necesitas editar dos archivos de configuración.

### Paso A: Editar `php.ini`

1.  En el Panel de XAMPP, haz clic en el botón **Config** al lado de Apache y selecciona `php.ini`.
2.  Busca (Ctrl+F) `[mail function]`.
3.  Encuentra y modifica (o descomenta quitando el `;`) las siguientes líneas:

```ini
SMTP=smtp.hostinger.com
smtp_port=465
sendmail_from = tu_correo@tudominio.com
sendmail_path = "\"C:\xampp\sendmail\sendmail.exe\" -t"
```

*(Asegúrate de que `sendmail_path` apunte a la ruta correcta donde instalaste XAMPP)*.

### Paso B: Editar `sendmail.ini`

1.  Ve a la carpeta donde instalaste XAMPP, usualmente `C:\xampp\sendmail`.
2.  Abre el archivo `sendmail.ini` con un editor de texto (Bloc de notas).
3.  Configúralo con los datos de Hostinger:

```ini
[sendmail]
smtp_server=smtp.hostinger.com
smtp_port=465
smtp_ssl=ssl
error_logfile=error.log
debug_logfile=debug.log
auth_username=tu_correo@tudominio.com
auth_password=tu_contraseña_real
force_sender=tu_correo@tudominio.com
```

**IMPORTANTE**: Debes reemplazar `tu_correo@tudominio.com` y `tu_contraseña_real` con una cuenta de correo válida que hayas creado en Hostinger.

## 3. Reiniciar Apache

Después de hacer estos cambios, **reinicia Apache** desde el panel de XAMPP (Stop -> Start) para que los cambios surtan efecto.
