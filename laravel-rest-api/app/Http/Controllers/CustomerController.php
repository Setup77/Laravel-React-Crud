<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Storage;

use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $customers = Customer::orderBy('updated_at', 'desc')->get();
        return response()->json($customers);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
  
    public function store(Request $request)
{
    $validated = $request->validate([
        'first_name'   => 'required|string|max:100',
        'last_name'    => 'required|string|max:100',
        'email'        => 'required|email|unique:customers,email',
        'phone'        => 'required|string|max:20',
        'profession'   => 'nullable|string|max:150',
        'localisation' => 'nullable|string|max:150',
        'description'  => 'nullable|string',
        'avatar'       => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
    ]);

  // ✅ Avatar par défaut
    $validated['avatar'] = 'photoDefaut.jpg';

    if ($request->hasFile('avatar')) {

        $file     = $request->file('avatar');
        $filename = $file->hashName(); // ex: gGfz5HFzjfC3bddDG0sFf3I.jpg

        // stockage physique
        $file->storeAs('avatars', $filename, 'public');

        // 🔥 en base : uniquement le nom
        $validated['avatar'] = $filename;
    }

    $customer = Customer::create($validated);

    return response()->json($customer, 201);
}


    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $customer = Customer::findOrFail($id);
        return response()->json($customer);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
public function update(Request $request, $id)
{
    $customer = Customer::findOrFail($id);

    $validated = $request->validate([
        'first_name'   => 'required|string|max:100',
        'last_name'    => 'required|string|max:100',
        'email'        => 'required|email|unique:customers,email,' . $id,
        'phone'        => 'required|string|max:20',
        'profession'   => 'nullable|string|max:150',
        'localisation' => 'nullable|string|max:150',
        'description'  => 'nullable|string',
        'avatar'       => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
    ]);

 
    // 🔁 Si un nouvel avatar est uploadé
    if ($request->hasFile('avatar')) {

        // ❌ supprimer l'ancien avatar UNIQUEMENT si ≠ photoDefaut.jpg
        if (
            $customer->avatar &&
            $customer->avatar !== 'photoDefaut.jpg' &&
            Storage::disk('public')->exists('avatars/' . $customer->avatar)
        ) {
            Storage::disk('public')->delete('avatars/' . $customer->avatar);
        }

        // ✅ nouveau fichier
        $file     = $request->file('avatar');
        $filename = $file->hashName();

        $file->storeAs('avatars', $filename, 'public');

        // ✅ en base : uniquement le nom
        $validated['avatar'] = $filename;
    }

    $customer->update($validated);

    return response()->json($customer);
}


    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
  public function destroy($id)
{
    $customer = Customer::findOrFail($id);

    if (
        $customer->avatar &&
        $customer->avatar !== 'photoDefaut.jpg' &&
        Storage::disk('public')->exists('avatars/' . $customer->avatar)
    ) {
        Storage::disk('public')->delete('avatars/' . $customer->avatar);
    }

    $customer->delete();

    return response()->json($customer);
}

}
