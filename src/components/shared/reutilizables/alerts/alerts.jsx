import Swal from 'sweetalert2';

const AlertsSwal = ({ url, className, children }) => {
  const handleClick = () => {
    Swal.fire({
      title: 'Redirigiendo...',
      text: 'Serás llevado a la página de reservas',
      icon: 'info',
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    }).then(() => {
      window.location.href = url;
    });
  };

  return (
    <div className={className} onClick={handleClick} style={{ cursor: 'pointer' }}>
      {children}
    </div>
  );
};

export default AlertsSwal;

