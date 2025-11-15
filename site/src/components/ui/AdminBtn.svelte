<div id="adinBtn">
	<a href="https://sitio-cms-demo.cliente.work/admin" target="_blank">Panel Admin</a>
</div>


<style>
	#adinBtn {
		width: -webkit-fit-content;
	}	

	#adinBtn a {
		position: relative;
		appearance: none;
		font-size: 84%;
		border: none 0px transparent;
		background-color: #efefef;
		padding: 4px 11px;
		border-radius: 5px;
		cursor: pointer;
	}

	#adinBtn a:focus-visible{
		border: none;
		outline: none;
	}
	#adinBtn a:hover{
		transition: background-color 300ms cubic-bezier(0.265, 0.010, 0.005, 1.650) ;
		background-color: var(--ida-color-main-first);
		color: #fff;
	}

	@media screen and (orientation:portrait){
		#adinBtn {
			align-self: flex-end;
		}
			#adinBtn a {
				font-size: 94%;
				background-color: #fff;
			}
	}
</style>